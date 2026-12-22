import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const useRazorpay = () => {
  const navigate = useNavigate();
  const generatePayment = async (amount) => {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/payment/generate-payment`,
      { amount },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    if (!res.data?.success || !res.data.data) {
      throw new Error(res.data?.message || "Unable to create payment order");
    }
    return res.data.data;
  };

  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const verifyPayment = async (options, productArray, address) => {
    const scriptLoaded = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );
    if (!scriptLoaded) {
      throw new Error("Razorpay Checkout failed to load. Check your connection.");
    }

    return new Promise((resolve, reject) => {
      const paymentObject = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY,
        ...options,
        image:
          "https://images.pexels.com/photos/19012033/pexels-photo-19012033/free-photo-of-gaming-computer-mouse.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        handler: async (response) => {
          try {
            const res = await axios.post(
              `${import.meta.env.VITE_API_URL}/payment/verify-payment`,
              {
                razorpay_order_id: options.id,
                razorpay_payment_id: response.razorpay_payment_id,
                amount: options.amount,
                address,
                productArray,
              },
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
              },
            );
            if (!res.data?.success) {
              throw new Error(res.data?.message || "Payment verification failed");
            }
            toast.success(res.data.message || "Payment verified");
            navigate("/success");
            resolve(res.data);
          } catch (error) {
            reject(error);
          }
        },
        modal: {
          ondismiss: () => resolve(null),
        },
        theme: {
          color: "#F37254",
        },
      });
      paymentObject.on("payment.failed", (response) => {
        toast.error(response.error?.description || "Payment failed");
        resolve(null);
      });
      paymentObject.open();
    });
  };

  return { generatePayment, verifyPayment };
};

export default useRazorpay;
