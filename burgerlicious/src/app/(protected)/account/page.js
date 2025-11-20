"use client";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { mockUsers } from "@/lib/data";
import { signOut } from "next-auth/react";

export default function AccountPage() {
  const { data: session } = useSession();
  const currentUser = mockUsers.find((u) => u.email === session?.user?.email);

  const [name, setName] = useState(currentUser?.name || "");
  const [addresses, setAddresses] = useState(currentUser?.addresses || []);
  const [message, setMessage] = useState("");

  const saveProfile = () => {
    if (currentUser) {
      currentUser.name = name;
      setMessage("Profile updated.");
    }
  };

  const addAddress = () => {
    const newAddr = { id: `addr_${Date.now()}`, label: "New", line1: "", city: "" };
    const next = [...addresses, newAddr];
    setAddresses(next);
    if (currentUser) currentUser.addresses = next;
  };

  if (!session?.user) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Account</h1>
      {message && <div className="text-green-700 text-sm">{message}</div>}

      <section className="space-y-3">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            className="mt-1 w-full border rounded px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input className="mt-1 w-full border rounded px-3 py-2" value={session.user.email} disabled />
        </div>
        <button className="rounded bg-black text-white px-3 py-1.5 hover:bg-gray-800" onClick={saveProfile}>Save profile</button>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Saved Addresses</h2>
        <div className="space-y-2">
          {addresses.map((a) => (
            <div key={a.id} className="border rounded p-3 grid sm:grid-cols-3 gap-3">
              <input className="border rounded px-2 py-1" value={a.label} onChange={(e) => {
                a.label = e.target.value; setAddresses([...addresses]);
              }} />
              <input className="border rounded px-2 py-1" value={a.line1} onChange={(e) => {
                a.line1 = e.target.value; setAddresses([...addresses]);
              }} />
              <input className="border rounded px-2 py-1" value={a.city} onChange={(e) => {
                a.city = e.target.value; setAddresses([...addresses]);
              }} />
            </div>
          ))}
        </div>
        <button className="mt-2 rounded bg-black text-white px-3 py-1.5 hover:bg-gray-800" onClick={addAddress}>Add address</button>
      </section>

      <section>
        <button className="rounded bg-red-600 text-white px-3 py-1.5 hover:bg-red-700" onClick={() => signOut()}>Logout</button>
      </section>
    </div>
  );
}