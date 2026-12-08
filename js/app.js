(() => {
  const basicCard = document.querySelector("#basicCard");
  const basicOptions = [...basicCard.querySelectorAll(".basic-option")];
  let basicSelected = basicOptions.find(option => option.classList.contains("active"));

  basicOptions.forEach(option => {
    option.addEventListener("click", () => {
      basicOptions.forEach(item => item.classList.remove("active"));
      option.classList.add("active");
      basicSelected = option;
      basicCard.querySelector(".basic-success").textContent = "";
    });
  });

  basicCard.querySelector(".basic-confirm").addEventListener("click", () => {
    const slot = basicSelected.dataset.slot;
    const time = basicSelected.dataset.time;
    basicCard.querySelector(".basic-success").textContent = `✓ ${slot} selected · ${time}`;
    const button = basicCard.querySelector(".basic-confirm");
    button.querySelector("span").textContent = "Slot Confirmed";
    button.style.background = "linear-gradient(110deg,#16a36a,#07864e)";
    button.querySelector("b").textContent = "✓";
  });

  const premiumCard = document.querySelector("#premiumCard");
  const dateOptions = [...premiumCard.querySelectorAll(".date-option")];
  const timeOptions = [...premiumCard.querySelectorAll(".time-option")];
  const deliveryMethods = [...premiumCard.querySelectorAll(".delivery-method")];
  const arrivalValue = premiumCard.querySelector(".arrival-value");
  const confirmButton = premiumCard.querySelector(".premium-confirm-btn");
  let selectedDate = "Today";
  let selectedTime = "6–8pm";
  let selectedMethod = "Standard Delivery";

  function updateEstimatedArrival() {
    arrivalValue.textContent = `${selectedDate}, ${selectedTime}`;
  }

  // Readable date-selection logic from the video, retained and completed.
  dateOptions.forEach(option => option.addEventListener("click", () => {
    dateOptions.forEach(item => item.classList.remove("active"));
    option.classList.add("active");
    selectedDate = option.dataset.date;
    updateEstimatedArrival();
    resetConfirmation();
  }));

  timeOptions.forEach(option => {
    option.addEventListener("click", () => {
      timeOptions.forEach(item => item.classList.remove("active"));
      option.classList.add("active");
      selectedTime = option.textContent.trim();
      updateEstimatedArrival();
      resetConfirmation();
    });
  });

  deliveryMethods.forEach(option => {
    option.addEventListener("click", () => {
      deliveryMethods.forEach(item => item.classList.remove("active"));
      option.classList.add("active");
      selectedMethod = option.dataset.method;
      resetConfirmation();
    });
  });

  function resetConfirmation() {
    confirmButton.classList.remove("success");
    confirmButton.querySelector("span").textContent = "Confirm Slot";
    confirmButton.querySelector("b").textContent = "→";
    premiumCard.querySelector(".premium-success").textContent = "";
  }

  confirmButton.addEventListener("click", () => {
    confirmButton.classList.add("success");
    confirmButton.querySelector("span").textContent = "Slot Confirmed";
    confirmButton.querySelector("b").textContent = "✓";
    premiumCard.querySelector(".premium-success").textContent =
      `${selectedMethod} · ${selectedDate}, ${selectedTime}`;
  });
})();