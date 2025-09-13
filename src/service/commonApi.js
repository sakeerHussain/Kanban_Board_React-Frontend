import axios from "axios";

const commonApi = async (method, url, reqbody) => {
  let configObj = {
    method: method, // get, post, patch, delete
    url: url, // the endpoints (like /tasks)
    data: reqbody,
    // request body (for post / patch)
  };

//   console.log(configObj);

  try {
    const response = await axios(configObj);
    return response;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

export default commonApi;
