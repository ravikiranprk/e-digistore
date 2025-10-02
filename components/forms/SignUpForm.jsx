"use client";

import bcrypt from "bcryptjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import InputField from "../parts/InputField";
import { createUser, getUserByEmail } from "@/server/users";

export default function SignInForm() {
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const onSubmitFn = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("You email/password is incorrect!");
      return;
    }

    try {
      const eUserData = await getUserByEmail(email);
      const eUser = Array.isArray(eUserData) ? eUserData[0] : eUserData;

      if (eUser) {
        setError("User already exists! Please login.");
        return;
      }

      const hashedPassword = bcrypt.hash(password, 10);

      const res = await createUser({ email, password: hashedPassword });

      if (!res || res.error) {
        setError("Error signing up! Please try again later");
        return;
      }

      alert("Account created successfully!");
      let form = e.target;
      form.reset();

      router.replace("/signin");
    } catch (error) {
      console.log(error);
      setError("Error signing up! Please try again later.");
      return;
    }
  };

  const inputFields = [
    {
      inputType: "text",
      id: "name",
      name: "name",
      labelText: "Name",
      value: name,
      onChangeFn: (e) => setName(e.target.value),
      placeholder: "Full Name"
    },
    {
      inputType: "email",
      id: "email",
      name: "email",
      labelText: "Email",
      value: email,
      onChangeFn: (e) => setEmail(e.target.value),
      placeholder: "Email"
    },
    {
      inputType: "password",
      id: "password",
      name: "password",
      labelText: "Password",
      value: password,
      onChangeFn: (e) => setPassword(e.target.value),
      placeholder: "Password"
    },
  ];

  return (
    <div className="form-container">
      <form onSubmit={onSubmitFn} className="form-content">
        {inputFields.map((field) => (
          <InputField field={field} key={field.id} />
        ))}
        <button type="submit" className="form-btn">Sign up</button>
      </form>

      <div className="">{error && <div className="">{error}</div>}</div>

      <div className="">
        Already have an account?{" "}
        <Link href="/signin" className="login-signup-btn">
          Sign in here.
        </Link>
      </div>
    </div>
  );
}
