axios.defaults.baseURL = SERVER;

const toast = new Notyf({
  position: {
    x: "right",
    y: "top",
  },
});

const checkSession = async () => {
  const session = await getSession();
  if (session) {
    window.location.href = "dashboard";
  }
};

checkSession();

const Login = async (e) => {
  try {
    e.preventDefault();

    const form = e.target;
    const elements = form.elements;
    const payload = {
      email: elements.email.value,
      password: elements.password.value,
    };

    const { data } = await axios.post("/api/login", payload);
    localStorage.setItem("authToken", data.token);

    toast.success(data.message);
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 2000);
  } catch (err) {
    toast.error(
      err.response ? err.response.data.message : err.response.data.message,
    );
  }
};
