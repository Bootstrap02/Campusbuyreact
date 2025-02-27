import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";
import Signin from "./Signin";
import "@testing-library/jest-dom";
import { act } from "react-dom/test-utils";

jest.mock("axios");

describe("Signin Component", () => {
  test("renders the Signin component correctly", () => {
    render(
      <BrowserRouter>
        <Signin />
      </BrowserRouter>
    );

    expect(screen.getByText("Welcome to Campusify")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email Address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByText("Submit")).toBeInTheDocument();
  });

  test("validates email input correctly", () => {
    render(
      <BrowserRouter>
        <Signin />
      </BrowserRouter>
    );

    const emailInput = screen.getByPlaceholderText("Email Address");
    fireEvent.change(emailInput, { target: { value: "invalidEmail" } });

    expect(screen.getByText("Invalid email address!")).toBeInTheDocument();
  });

  test("validates password input correctly", () => {
    render(
      <BrowserRouter>
        <Signin />
      </BrowserRouter>
    );

    const passwordInput = screen.getByPlaceholderText("Password");
    fireEvent.change(passwordInput, { target: { value: "short" } });

    expect(
      screen.getByText("Password must be more than 8 characters and contain only letters and digits.")
    ).toBeInTheDocument();
  });

  test("toggles password visibility", () => {
    render(
      <BrowserRouter>
        <Signin />
      </BrowserRouter>
    );

    const toggleIcon = screen.getByRole("button", { name: /toggle password/i });
    const passwordInput = screen.getByPlaceholderText("Password");

    expect(passwordInput).toHaveAttribute("type", "password");

    fireEvent.click(toggleIcon);
    expect(passwordInput).toHaveAttribute("type", "text");

    fireEvent.click(toggleIcon);
    expect(passwordInput).toHaveAttribute("type", "password");
  });

  test("submits login form successfully", async () => {
    axios.post.mockResolvedValue({
      data: { user: "Test User" },
    });

    render(
      <BrowserRouter>
        <Signin />
      </BrowserRouter>
    );

    const emailInput = screen.getByPlaceholderText("Email Address");
    const passwordInput = screen.getByPlaceholderText("Password");
    const submitButton = screen.getByText("Submit");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "Password123" } });

    await act(async () => {
      fireEvent.click(submitButton);
    });

    expect(localStorage.getItem("userData")).toContain("Test User");
  });
});







// Ngoziejechi8@gmail.com
// Oluchukwudeborah12@gmail.com
// alphafemales74@gmail.com
// amaka2k29@gmail.com
// bellogodwin43@gmail.com
// bellogodwin44@gmail.com
// bootstrap199502@gmail.com
// brandelevate8@gmail.com
// campusify2@gmail.com
// divineimmanuel2020@gmail.com
// divyempire2@gmail.com
// divyempire826@gmail.com
// emekeegbune01@gmail.com
// estherogbon2104@gmail.com
// gbefakarina@gmail.com
// igwegospel9@gmail.com
// khalfanaikhalfan443@gmail.com
// louismatrix47@gmail.com
// lsdivyempire@gmail.com
// ojihpeaceforgod@gmail.com
// oludunmademary@gmail.com
// oluwaseunfavour44@gmail.com
// olympiastudios6@gmail.com
// onimotunrayo70@gmail.com
// ottahuk@gmail.com
// pastorudegbuefidelis@gmail.com
// princewillmatrix47@gmail.com
// sambabs202@gmail.com
// trollkingdomblog3@gmail.com
// udegbue02@gmail.com
// udegbue69@gmail.com
// wisdomimmanuel66@gmail.com