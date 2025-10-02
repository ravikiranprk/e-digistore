"use client";

import { signIn } from "next-auth/react";
import bcrypt from "bcryptjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import InputField from "../parts/InputField";
import { getUserByEmail } from "@/server/users";

export default function SignInForm() {
  const [password, setPassword] = useState("");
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

      if (!eUserData || eUserData.error) {
        setError("User not found! Please signup.");
        return;
      }

      const eUser = Array.isArray(eUserData) ? eUserData[0] : eUserData;

      if (!eUser || !eUser.id) {
        setError("User info is incomplete!");
        return;
      }

      const isPasswordsMatch = bcrypt.compare(password, eUser.password);

      if (!isPasswordsMatch) {
        setError("Incorrect password.");
        return;
      }

      const res = signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (res.error) {
        setError("Invalid email/password!");
        return;
      }

      router.replace("/");
    } catch (error) {
      console.log(error);
      setError("Error signing in! Please try again later.");
      return;
    }
  };

  const inputFields = [
    {
      inputType: "email",
      id: "email",
      name: "email",
      labelText: "Email",
      value: email,
      onChangeFn: (e) => setEmail(e.target.value),
      placeholder: "Email",
    },
    {
      inputType: "password",
      id: "password",
      name: "password",
      labelText: "Password",
      value: password,
      onChangeFn: (e) => setPassword(e.target.value),
      placeholder: "Password",
    },
  ];

  return (
    <div className="form-container">
      <form onSubmit={onSubmitFn} className="form-content">
        {inputFields.map((field) => (
          <InputField field={field} key={field.id} />
        ))}
        <button type="submit" className="form-btn">Sign in</button>
      </form>

      <div className="">{error && <div className="">{error}</div>}</div>

      <div className="">
        Don't have an account?{" "}
        <Link href="/signup" className="login-signup-btn">
          Sign up here.
        </Link>
      </div>
    </div>
  );
}
