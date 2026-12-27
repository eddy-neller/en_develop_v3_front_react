import "@/i18n";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { createMemoryRouter, Link, RouterProvider } from "react-router";
import { ConfirmProvider } from "@/contexts/ConfirmContext";
import { useUnsavedChanges } from "@/lib/navigation/useUnsavedChanges";
import { answerConfirm, isUnloadHeld } from "@/lib/utils/tests/base-tests";

const QUESTION = "Leave this page?";

const Form = () => {
  const [text, setText] = useState("");
  const navigateAfterSave = useUnsavedChanges(text !== "");

  return (
    <>
      <input
        aria-label="Message"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="button" onClick={() => navigateAfterSave("/saved")}>
        Save
      </button>
      <Link to="/other">Other page</Link>
      <Link to="?edit#content">Skip to content</Link>
      <Link to="/form">Close the edition</Link>
    </>
  );
};

describe("useUnsavedChanges", () => {
  const setup = async (typed: string) => {
    const user = userEvent.setup();
    const router = createMemoryRouter(
      [
        { path: "/form", element: <Form /> },
        { path: "*", element: <p>Elsewhere</p> },
      ],
      { initialEntries: ["/before", "/form?edit"] }
    );
    render(
      <ConfirmProvider>
        <RouterProvider router={router} />
      </ConfirmProvider>
    );
    if (typed) await user.type(screen.getByLabelText("Message"), typed);
    return { user, router };
  };

  it("should let go of a form nobody started", async () => {
    const { user, router } = await setup("");

    expect(isUnloadHeld()).toBe(false);
    await user.click(screen.getByRole("link", { name: "Other page" }));

    expect(router.state.location.pathname).toBe("/other");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("should stay on the page with the text when refused, then ask again", async () => {
    const { user, router } = await setup("Hello");

    for (let attempt = 0; attempt < 2; attempt += 1) {
      await user.click(screen.getByRole("link", { name: "Other page" }));
      await answerConfirm(user, QUESTION, "Cancel");
      await waitFor(() =>
        expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
      );
      expect(router.state.location.pathname).toBe("/form");
      expect(screen.getByLabelText("Message")).toHaveValue("Hello");
    }
  });

  it("should leave once confirmed", async () => {
    const { user, router } = await setup("Hello");

    await user.click(screen.getByRole("link", { name: "Other page" }));
    await answerConfirm(user, QUESTION, "Leave the page");

    expect(await screen.findByText("Elsewhere")).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/other");
  });

  it("should ask before going back", async () => {
    const { user, router } = await setup("Hello");

    await act(() => router.navigate(-1));
    await answerConfirm(user, QUESTION, "Leave the page");

    await waitFor(() => expect(router.state.location.pathname).toBe("/before"));
  });

  it("should only follow the answer to the last question", async () => {
    const { user, router } = await setup("Hello");

    await user.click(screen.getByRole("link", { name: "Other page" }));
    await screen.findByRole("alertdialog", { name: QUESTION });
    await act(() => router.navigate(-1));
    await answerConfirm(user, QUESTION, "Leave the page");

    await waitFor(() => expect(router.state.location.pathname).toBe("/before"));
  });

  it("should ask when only the query changes, not the anchor", async () => {
    const { user, router } = await setup("Hello");

    await user.click(screen.getByRole("link", { name: "Skip to content" }));
    expect(router.state.location.hash).toBe("#content");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Close the edition" }));
    expect(
      await screen.findByRole("alertdialog", { name: QUESTION })
    ).toBeInTheDocument();
  });

  it("should not hold a redirection of the site", async () => {
    const { router } = await setup("Hello");

    await act(() => router.navigate("/login", { replace: true }));

    expect(router.state.location.pathname).toBe("/login");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("should leave without a question once saved", async () => {
    const { user, router } = await setup("Hello");

    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(router.state.location.pathname).toBe("/saved");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("should hold a reload while the form is started", async () => {
    const { user } = await setup("Hello");
    expect(isUnloadHeld()).toBe(true);

    await user.clear(screen.getByLabelText("Message"));
    expect(isUnloadHeld()).toBe(false);
  });
});
