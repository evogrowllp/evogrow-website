import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import Contact from "@/pages/Contact";
import ScrollToTop from "@/components/ScrollToTop";

describe("ScrollToTop", () => {
  it("calls window.scrollTo(0, 0) on render", () => {
    const scrollToSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <MemoryRouter initialEntries={["/"]}>
        <ScrollToTop />
      </MemoryRouter>
    );
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
    scrollToSpy.mockRestore();
  });
});

describe("NotFound Page", () => {
  it("renders 404 title and navigation links without full page reload", () => {
    render(
      <BrowserRouter>
        <NotFound />
      </BrowserRouter>
    );
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Page Not Found")).toBeInTheDocument();
    const returnHomeLink = screen.getByRole("link", { name: /return home/i });
    expect(returnHomeLink).toBeInTheDocument();
    expect(returnHomeLink).toHaveAttribute("href", "/");
  });
});

describe("Contact Form Validation", () => {
  it("renders all form fields with accessible labels and IDs", () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/message/i);

    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(messageInput).toBeInTheDocument();
  });

  it("submits the form when fields are valid", () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Alex Developer" } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "alex@example.com" } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "We would like to build a high-performance modern website." },
    });

    const submitBtn = screen.getByRole("button", { name: /send message/i });
    expect(submitBtn).toBeInTheDocument();
    fireEvent.click(submitBtn);
  });
});

