import axios from "axios";
import { IUser } from "./servicesType";

const API_URL = "http://localhost:3000/users"; // It's better to keep this in a constant

const UseService = () => {
  const CreateUser = async (target: IUser) => {
    try {
      const response = await axios.post(API_URL, {
        name: target.name,
        email: target.email,
        password: target.password,
        address: target.address,
        phoneNumber: target.phoneNumber,
      });

      console.log("--- Success:", response.data);
      return response.data;
    } catch (error) {
      // 1. Handle Axios specific errors
      if (axios.isAxiosError(error)) {
        const serverResponse = error.response;

        // Log the specific error for debugging
        console.error("--- Server Error Data:", serverResponse?.data);
        console.error("--- Status Code:", serverResponse?.status);

        // Throw a user-friendly error message
        // NestJS sends validation errors in 'message' (can be an array or string)
        const errorMessage =
          serverResponse?.data?.message || "حدث خطأ غير متوقع";
        throw new Error(
          Array.isArray(errorMessage) ? errorMessage[0] : errorMessage,
        );
      }

      // 2. Handle generic network/code errors
      console.error("--- Unexpected Error:", error);
      throw new Error("لا يمكن الاتصال بالسيرفر. تأكد من اتصالك بالإنترنت.");
    }
  };

  const GetUser = async (target: { email: string; password: string }) => {
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email: target.email,
        password: target.password,
      });

      console.log("--- User Data:", response.data);
      return response.data;
    } catch (error) {
      // Handle Axios specific errors
      if (axios.isAxiosError(error)) {
        const serverResponse = error.response;

        console.error("--- Server Error Data:", serverResponse?.data);
        console.error("--- Status Code:", serverResponse?.status);

        const errorMessage =
          serverResponse?.data?.message || "البريد أو كلمة المرور غير صحيحة";
        throw new Error(
          Array.isArray(errorMessage) ? errorMessage[0] : errorMessage,
        );
      }

      // Handle generic errors
      console.error("--- Get User Error:", error);
      throw new Error("لا يمكن الاتصال بالسيرفر. تأكد من اتصالك بالإنترنت.");
    }
  };

  return { CreateUser, GetUser };
};

export { UseService };

