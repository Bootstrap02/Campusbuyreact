import React from 'react';
import Categories from '../Components/Categories.js';
import { Trendingproducts, Latestproducts } from '../Components/Trendingproducts.js';

const SectionHead = ({ title, hint }) => (
  <div className='cb-section-head'>
    <h2>{title}</h2>
    {hint ? <p>{hint}</p> : null}
  </div>
);

const Home = () => {
  let universities = JSON.parse(localStorage.getItem('universities'));

  if (!universities) {
    universities = {
      label: 'All Universities',
      value: 'All Universities',
    };
    localStorage.setItem('universities', JSON.stringify(universities));
  }

  return (
    <div className='mb-[5rem]'>
      <section className='cb-section' aria-label='Browse by category'>
        <SectionHead title='Browse by category' hint={`Showing listings from ${universities.value}`} />
        <Categories className='' />
      </section>

      <section className='cb-section' aria-label='Trending products'>
        <SectionHead title='Trending now' hint='Premium listings students are looking at' />
        <Trendingproducts className='mb-4' />
      </section>

      <section className='cb-section' aria-label='Latest arrivals'>
        <SectionHead title='Just listed' hint='The newest items on campus' />
        <Latestproducts className='mb-4' />
      </section>
    </div>
  );
};

export default Home;
