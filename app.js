document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const occupation = form.querySelector("input[type='text']").value;
    const salary = form.querySelector("input[type='number']").value;

    alert(`Welcome ${occupation}! Your salary is ₹${salary}. ARTHA AI will now help you save smarter!`);
  });
});
