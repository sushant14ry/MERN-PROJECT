window.onload = () => {
  fetchHistory();
  fetchProfileimage();
};

const getToken = () => {
  const options = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("authToken")}`,
    },
  };
  return options;
};

const toast = new Notyf({
  position: {
    x: "right",
    y: "top",
  },
});

const logout = () => {
  localStorage.clear();
  window.location.href = "/login";
};

const fetchHistory = async () => {
  try {
    const { data } = await axios.get("/api/share", getToken());
    const table = document.getElementById("table");
    const notFoundUI = `
        <div class="p-16 text-center">
            <h1 class="text-2xl text-gray-500">Opps! No history found</h1>
        </div>
    `;

    if (data.length === 0) {
      table.innerHTML = notFoundUI;
      return;
    }
    for (let item of data) {
      // console.log(item);
      const ui = ` <tr class="text-gray-500 border-b border-gray-100">
                        <td class="py-4 pl-6">${item.file.filename}</td>
                        <td>${item.reciever}</td>
                        <td>${moment(item.createdAt).format("DD MMM YYYY hh:mm A")}</td>
                    </tr>`;
      table.innerHTML += ui;
    }
  } catch (error) {
    console.log(error);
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
