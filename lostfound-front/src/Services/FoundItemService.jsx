import axios from "axios";

const FOUND_URL = "http://localhost:9595/lostfound/found";
const ID_URL = "http://localhost:9595/lostfound/found-id";

export const saveFoundItem = (item) => {
  return axios.post(FOUND_URL, item, {
    withCredentials: true,
  });
};

export const getAllFoundItems = () => {
  return axios.get(FOUND_URL, {
    withCredentials: true,
  });
};

export const generateFoundId = () => {
  return axios.get(ID_URL, {
    withCredentials: true,
  });
};

export const getFoundItemsByLostItem = (id) => {
  return axios.get(`${ID_URL}/${id}`, {
    withCredentials: true,
  });
};

