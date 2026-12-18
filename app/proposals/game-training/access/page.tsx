"use client";
import { useEffect, useRef, useState } from "react";
export default function Access() {
  const fired = useRef(false);
  const [message, setMessage] = useState("Checking your private link…");
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const token = location.hash.slice(1);
    history.replaceState(null, "", location.pathname);
    const fail = () => setMessage("This link is unavailable. Ask Axenity for a new private link.");
    if (!token) {
      fail();
      return;
    }
    fetch("./session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
      cache: "no-store",
      referrerPolicy: "no-referrer",
    })
      .then((r) => {
        if (r.ok) location.replace("/proposals/game-training");
        else if (r.status === 429)
          setMessage("Too many attempts. Reopen your invitation in a minute.");
        else fail();
      })
      .catch(fail);
  }, []);
  return (
    <main className="mx-auto max-w-lg px-8 py-32">
      <h1 className="text-2xl font-bold">Axenity · Private proposal</h1>
      <p className="mt-4" role="status">
        {message}
      </p>
    </main>
  );
}
