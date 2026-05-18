import axios from "axios";

const API_URL =
  "http://127.0.0.1:8000/api/tours/";


// GET ALL TOURS
export const getTours = async () => {

  try {

    const response = await axios.get(
      API_URL
    );

    return response.data;

  } catch (error) {

    console.log(error);
  }
};


// CREATE TOUR
export const createTour = async (
  tourData
) => {

  try {

    const response = await axios.post(
      API_URL,
      tourData
    );

    return response.data;

  } catch (error) {

    console.log(error);
  }
};