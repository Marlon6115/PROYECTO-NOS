"use client";

import { useState } from "react";
import axios from "axios";

export const useConfirm = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const confirmEmail = async (token) => {
    setLoading(true);
    setError("");

    try {
      const respuesta = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/auth/confirm/${token}`,
      );

      return respuesta.data;
    } catch (err) {
      const message =
        err.response?.data?.mensaje ||
        "No se pudo confirmar el correo";

      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { confirmEmail, loading, error };
};
