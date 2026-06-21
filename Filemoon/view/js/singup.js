axios.defaults.baseURL = SERVER;

const notyf = new Notyf({
  position: {
    x: "right",
    y: "top",
  },
});

const checkSession = async () => {
  const session = await getSession();
  if (session) {
    window.location.href = "/dashboard";
  }
};

checkSession();

const singup = async (e) => {
  try {
    e.preventDefault();
    const form = e.target;
    const elements = form.elements;
    const payload = {
      fullname: elements.fullname.value,
      email: elements.email.value,
      mobile: elements.mobile.value,
      password: elements.password.value,
    };

    const response = await axios.post("/api/singup", payload);
    form.reset();
    notyf.success(response.data.message);
    setTimeout(() => {
      window.location.href = "/login";
    }, 2000);
  } catch (err) {
    notyf.error(err.response ? err.response.data.message : err.message);
  }
};
