
import { schedulesDay } from "./load.js"
import { scheduleCancel } from "../../services/shedule-cancel.js";

const periods = document.querySelectorAll(".period");

periods.forEach((period) => {
  period.addEventListener("click", async (e) => {
    if (e.target.classList.contains("cancel-icon")) {
      const item = e.target.closest("li");
      const { id } = item.dataset;

      if(id){
        const isConfirm = confirm("tem certeza que deseja cancelar esse afendamento")

        if (isConfirm) {
        await scheduleCancel({id})
        schedulesDay()
      }
      }
      
    }
  });
});
