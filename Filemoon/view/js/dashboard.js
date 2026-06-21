axios.defaults.baseURL = SERVER;

const toast = new Notyf({
  position: {
    x: "right",
    y: "top",
  },
});

window.onload = () => {
  fetchProfileimage();

  showUserDetails();
  fetchRecentFiles();
  fetchSharedFiles();

  fetchFilesReport();
};

const getToken = () => {
  const options = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("authToken")}`,
    },
  };
  return options;
};

const Logout = () => {
  localStorage.clear();
  window.location.href = "/login";
};

const showUserDetails = async () => {
  const session = await getSession();

  const fullname = document.getElementById("fullname");
  fullname.innerHTML = session.fullname;

  const email = document.getElementById("email");
  email.innerHTML = session.email;
};

const getSize = (size) => {
  const mb = size / 1000 / 1000;
  return mb.toFixed(1);
};

const fetchRecentFiles = async () => {
  try {
    const { data } = await axios.get("/api/file?limit=5", getToken());
    const recentFileBox = document.getElementById("recentfilesbox");
    for (let item of data) {
      const ui = `
          <div class="flex justify-between items-start">
            <div>
              <h1 class="font-medium text-zinc-500">${item.filename}</h1>
              <small class="text-gray-500 text-sm">${getSize(item.size)} MB</small>
            </div>
            <p class="text-sm text-gray-600">${moment(item.createdAt).format("DD MM YYYY, hh:mm A")}</p>
          </div>`;
      recentFileBox.innerHTML += ui;
    }
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  }
};

const fetchSharedFiles = async () => {
  try {
    const { data } = await axios.get("/api/share?limit=5", getToken());
    const fileShareBox = document.getElementById("recentsharedbox");
    for (let item of data) {
      // console.log(item);
      const ui = `
          <div class="flex justify-between items-start">
            <div>
              <h1 class="font-medium text-zinc-500">${item.file.filename}</h1>
              <small class="text-gray-500 text-sm">${item.reciever}</small>
            </div>
            <p class="text-sm text-gray-600">${moment(item.createdAt).format("DD MM YYYY, hh:mm A")}</p>
          </div>`;
      fileShareBox.innerHTML += ui;
    }
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  }
};

const fetchFilesReport = async () => {
  try {
    const { data } = await axios.get("/api/dashboard", getToken());
    const reportCard = document.getElementById("reportCard");
    for (let item of data) {
      // console.log(item);
      const ui = `
      <div class="relative overflow-hidden bg-white rounded-lg shadow hover:shadow-lg h-40 flex items-center justify-center flex-col">
                        <h1 class="text-xl font-semibold text-gray-500 mb-2">${item.type.split("/")[0]}</h1>
                        <p class="text-4xl font-bold">${item.total}</p>

                        <div class="flex justify-center items-center w-[100px] h-[100px] rounded-full absolute top-8 -left-6 " style="background-image: linear-gradient(120deg, #f093fb 0%, #f5576c 100%);">
                            <i class="ri-video-add-fill text-4xl text-white"></i>
                        </div>
                    </div>
      `;
      reportCard.innerHTML += ui;
    }
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  }
};

const uploadImage = () => {
  try {
    const input = document.createElement("input");
    const pic = document.getElementById("profile");

    input.type = "file";
    input.accept = "image/*";
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      const formdata = new FormData();
      formdata.append("picture", file);

      await axios.put("/api/profile", formdata, getToken());
      const url = URL.createObjectURL(file);
      pic.src = url;
    };
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  }
};

const fetchProfileimage = async () => {
  try {
    const options = {
      resonseType: "blob",
      ...getToken(),
    };
    const { data } = await axios.get("/api/profile", options);
    // console.log(data);
    const url = URL.createObjectURL(data);
    const pic = document.getElementById("profile");
    pic.src = url;
  } catch (err) {
    if (!err.response) return toast.error(err.message);

    const error = await err.response.data.text();
    const { message } = JSON.parse(error);
    toast.error(message);
  }
};
