import dayjs from "dayjs";
const form = document.querySelector("form");
const selectdDate = document.querySelector("#date");

const inputToday = dayjs(new Date()).format("YYYY-MM-DD");

selectdDate.value = inputToday;

selectdDate.min = inputToday;

form.onsubmit = (e) => {
  e.preventDefault();
};
