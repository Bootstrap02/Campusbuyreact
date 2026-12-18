import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints, session } from '../lib/api.js';
import { WS_URL } from '../lib/config.js';
import { timeAgo } from '../lib/format.js';
import Avatar from '../components/ui/Avatar.jsx';
import Button from '../components/ui/Button.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';
import { EmptyState, ErrorState, PageLoader } from '../components/ui/Feedback.jsx';
import Icon from '../components/ui/Icon.jsx';

const otherSide = (c, myId) => (String(c.senderId) === String(myId)
  ? { name: c.receiver, image: c.receiverImage }
  : { name: c.sender, image: c.senderImage });
const lastMessage = (c) => c.conversation?.[c.conversation.length - 1];

function Thread({ id, onChanged }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: convo, loading, error, reload, setData } = useFetch(() => endpoints.conversation(id), [id]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const bottom = useRef(null);
  const socket = useRef(null);

  // mark as read when opened
  useEffect(() => { endpoints.markRead(id).then(onChanged).catch(() => {}); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  // live updates over an authenticated WebSocket (falls back to plain HTTP sending if it is not connected)
  useEffect(() => {
    const token = session.read()?.accessToken;
    if (!token) return undefined;
    let ws;
    try { ws = new WebSocket(`${WS_URL}/?token=${encodeURIComponent(token)}`); } catch { return undefined; }
    socket.current = ws;
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'MESSAGE_RECEIVED' && msg.payload.conversationId === id) {
          setData((prev) => (prev && !prev.conversation.some((m) => m._id === msg.payload.message._id)
            ? { ...prev, conversation: [...prev.conversation, msg.payload.message] }
            : prev));
        }
      } catch { /* ignore malformed frames */ }
    };
    return () => { ws.close(); socket.current = null; };
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }); }, [convo?.conversation?.length]);

  const send = async (e) => {
    e.preventDefault();
    const message = text.trim();
    if (!message) return;
    setSending(true);
    try {
      const ws = socket.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'NEW_MESSAGE', payload: { conversationId: id, message } }));
      } else {
        setData(await endpoints.reply(id, message));
      }
      setText('');
    } catch (err) { toast.error(err.message); } finally { setSending(false); }
  };

  const remove = async () => {
    try { await endpoints.deleteConversation(id); toast.success('Conversation deleted'); onChanged(); navigate('/messages'); }
    catch (err) { toast.error(err.message); }
  };

  if (loading) return <PageLoader />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const who = otherSide(convo, user._id);

  return (
    <div className="flex h-[calc(100vh-9rem)] flex-col sm:h-[70vh]">
      <div className="flex items-center gap-3 border-b border-ink-100 p-3">
        <Link to="/messages" className="btn-ghost !p-2 md:hidden" aria-label="Back to conversations"><Icon name="left" /></Link>
        <Avatar user={{ firstname: who.name, image: who.image ? [who.image] : [] }} />
        <p className="flex-1 truncate font-bold">{who.name}</p>
        <button onClick={() => setConfirm(true)} className="btn-ghost !p-2 text-coral" aria-label="Delete conversation"><Icon name="trash" /></button>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto bg-cream p-4">
        {convo.conversation.map((m) => {
          const mine = String(m.sender) === String(user._id);
          return (
            <div key={m._id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${mine ? 'rounded-br-sm bg-brand text-ink-950' : 'rounded-bl-sm bg-white shadow-card'}`}>
                <p className="whitespace-pre-line break-words">{m.message}</p>
                <p className="mt-0.5 text-[10px] opacity-60">{timeAgo(m.createdAt)}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottom} />
      </div>
      <form onSubmit={send} className="flex gap-2 border-t border-ink-100 p-3">
        <input className="input" value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} placeholder="Write a message…" aria-label="Message" />
        <Button type="submit" loading={sending} aria-label="Send"><Icon name="send" className="h-4 w-4" /></Button>
      </form>
      <ConfirmDialog open={confirm} danger title="Delete conversation?" text="This removes it from both inboxes." confirmLabel="Delete" onCancel={() => setConfirm(false)} onConfirm={remove} />
    </div>
  );
}

export default function Messages() {
  useDocumentTitle('Messages');
  const { id } = useParams();
  const { user } = useAuth();
  const { data, loading, error, reload } = useFetch(() => endpoints.conversations(), [], { emptyOn404: true });
  const refresh = useCallback(() => reload(), [reload]);

  return (
    <div className="container-page py-6">
      <h1 className="mb-4 text-2xl font-extrabold">Messages</h1>
      <div className="card grid overflow-hidden md:grid-cols-[18rem_1fr]">
        <aside className={`border-ink-100 md:block md:border-r ${id ? 'hidden' : ''}`}>
          {loading && <PageLoader />}
          {error && <ErrorState error={error} onRetry={reload} />}
          {!loading && !error && !data?.length && <EmptyState title="No conversations yet" text="Message a seller from any listing to get started." />}
          <ul className="max-h-[70vh] divide-y divide-ink-100 overflow-y-auto">
            {(data || []).map((c) => {
              const who = otherSide(c, user._id);
              const last = lastMessage(c);
              return (
                <li key={c._id}>
                  <Link to={`/messages/${c._id}`} className={`flex items-center gap-3 p-3 hover:bg-brand-soft ${c._id === id ? 'bg-brand-soft' : ''}`}>
                    <Avatar user={{ firstname: who.name, image: who.image ? [who.image] : [] }} size="h-11 w-11" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{who.name}</p>
                      <p className="truncate text-xs text-ink-500">{last?.message || 'No messages'}</p>
                    </div>
                    {c.unread && String(last?.sender) !== String(user._id) && <span className="h-2.5 w-2.5 rounded-full bg-coral" aria-label="Unread" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
        <section className={id ? '' : 'hidden md:grid md:place-items-center'}>
          {id ? <Thread key={id} id={id} onChanged={refresh} /> : <p className="p-10 text-sm text-ink-500">Select a conversation</p>}
        </section>
      </div>
    </div>
  );
}
