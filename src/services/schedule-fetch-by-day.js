import dayjs from "dayjs";
import { apiConfig } from "../services/api-config.js";
export async function scheduleFetchByDay({ date }) {
  try {
    const response = await fetch(`${apiConfig.baseURL}/schedules`);

    const data = await response.json();

    const dailySchedules = data.filter((schedule) => {
      return dayjs(date).isSame(schedule.when, "day")
    });

    return dailySchedules

  } catch (error) {
    alert("nao foi possivel buscar os dados");
    console.log(error);
  }
}
