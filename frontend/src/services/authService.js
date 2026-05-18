import api from "../api/axios";


export const loginUser = async (
  credentials
) => {

  try {

    const response =
      await api.post(
        "token/",
        credentials
      );

    return response.data;

  } catch (error) {

    console.log(error);
  }
};