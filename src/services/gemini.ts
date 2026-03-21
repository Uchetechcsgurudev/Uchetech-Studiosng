export const getProjectConsultation = async (prompt: string) => {
  try {
    const response = await fetch("/api/consult", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Server Error Details:", errorData.details);
      throw new Error(errorData.error || "Failed to get consultation");
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Consultation Error:", error);
    return "I'm sorry, I'm having trouble connecting to my strategic brain right now. Please try again or contact us directly!";
  }
};
