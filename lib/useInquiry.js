import { useState } from "react";

export default function useInquiry(query, setQuery) {
  const [loading, setLoading] = useState(false);
  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const response = await fetch("/api/query/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(query),
      });
      const result = await response.json();
      if (!response.ok || !result.success)
        throw Error(result.error || "Submission failed.");
      setQuery({ name: "", email: "", number: "", type: "", userQuery: "" });
      alert("Query submitted successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }
  return { loading, handleSubmit };
}
