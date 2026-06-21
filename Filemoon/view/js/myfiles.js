axios.defaults.baseURL = SERVER;

window.onload = () => {
  fetchFiles();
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

const toogleDrawer = () => {
  const drawer = document.getElementById("drawer");
  const rightValue = drawer.style.right;

  if (rightValue === "0px") {
    drawer.style.right = "-33.33%";
  } else {
    drawer.style.right = "0px";
  }
};

const uploadFile = async (e) => {
  e.preventDefault();
  const uploadButton = document.getElementById("upload-btn");

  try {
    const progress = document.getElementById("progress");

    const form = e.target;
    const formdata = new FormData(form);

    const file = formdata.get("file");
    const fileSize = getSize(file.size);
    if (fileSize > 200) {
      return toast.error("File size should be less than 200 MB");
    }

    const options = {
      onUploadProgress: (e) => {
        const loaded = e.loaded;
        const total = e.total;
        const PercentageValue = Math.floor((loaded / total) * 100);
        progress.style.width = `${PercentageValue}%`;
        progress.innerHTML = `${PercentageValue}%`;
      },
      ...getToken(),
    };

    uploadButton.disabled = true;
    const { data } = await axios.post("/api/file", formdata, options);
    toast.success(`${data.filename} has been Upload !!`);
    fetchFiles();

    ((progress.style.width = 0), (progress.innerHTML = ""));
    form.reset();
    toogleDrawer();
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  } finally {
    uploadButton.disabled = false;
  }
};

const getSize = (size) => {
  const mb = size / 1000 / 1000;
  return mb.toFixed(1);
};

const fetchFiles = async () => {
  try {
    const { data } = await axios.get("/api/file", getToken());
    const table = document.getElementById("files-table");
    table.innerHTML = "";
    for (let file of data) {
      const ui = `
                <tr class="text-gray-500 border-b border-gray-100">
                        <td class="py-4 pl-2 capitalize">${file.filename}</td>
                        <td class="capitalize">${file.type}</td>
                        <td>${getSize(file.size)} MB</td>
                        <td >${moment(file.createdAt).format("DD MMM YYYY")}</td>
                        <td>
                            <div class="space-x-2 space-y-2">
                                <button class="w-[32px] h-[32px] bg-rose-400 hover:bg-rose-600 text-white rounded" onclick="deleteFile('${file._id}',this)">
                                    <i class="ri-delete-bin-4-line"></i>
                                </button>

                                <button class="w-[32px] h-[32px] bg-green-400 hover:bg-green-600 text-white rounded" onclick="downloadFile('${file._id}','${file.filename}', this)">
                                    <i class="ri-download-line"></i>
                                </button>

                                <button class="w-[32px] h-[32px] bg-amber-400 hover:bg-amber-600 text-white rounded" onclick ="OpenModelForShare('${file._id}', '${file.filename}')">
                                    <i class="ri-share-line"></i>
                                </button>

                            </div>
                        </td>
                    </tr>
      `;
      table.innerHTML += ui;
    }
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  }
};

const deleteFile = async (id, btn) => {
  try {
    btn.innerHTML = '<i class="ri-loader-line animate_spin"></i>';
    btn.disabled = true;

    await axios.delete(`/api/file/${id}`, getToken());
    toast.success("File has been Deleted !!");
    fetchFiles();
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  } finally {
    btn.innerHTML = '<i class="ri-download-line"></i>';
    btn.disabled = false;
  }
};

const downloadFile = async (id, filename, btn) => {
  try {
    btn.innerHTML = '<i class="ri-loader-line animate_spin"></i>';
    btn.disabled = true;

    const options = {
      responseType: "blob",
      ...getToken(),
    };
    const { data } = await axios.get(`/api/file/download/${id}`, options);
    const ext = data.type.split("/").pop();

    const url = URL.createObjectURL(data);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.${ext}`;
    a.click();
    a.remove();
  } catch (err) {
    if (!err.response) {
      return toast.error(err.message);
    }

    const error = await err.response.text();
    const { message } = JSON.parse(error);
    if (err.response.status === 404) {
      return toast.error("File not found");
    }
    toast.error(message);
  } finally {
    btn.innerHTML = '<i class="ri-download-line"></i>';
    btn.disabled = false;
  }
};

const OpenModelForShare = (id, filename) => {
  new Swal({
    showConfirmButton: false,
    html: `
      <form class="text-left flex flex-col gap-6" onsubmit="ShareFile('${id}',event)">
        <h2 class="font-medium text-black text-2xl text-center">Share File</h2>
        <input type="email" name="email" id="email" placeholder="Enter Sender Email" class="p-2 rounded border border-gray-300 w-full" required /> 
        <button id="sendbtn" class="bg-indigo-600 text-white rounded py-3 px-8 w-fit font-medium">Send Link</button>
        <div class="flex items-center gap-2">
          <p class="text-gray-500">You are Sharing - </p>
          <p class="text-green-500 font-medium">${filename}</p>
        </div>
      </form>
    `,
  });
};

const ShareFile = async (id, e) => {
  const sendbtn = document.getElementById("sendbtn");
  const form = e.target;
  try {
    e.preventDefault();
    sendbtn.disabled = true;
    sendbtn.innerHTML = `<i class="ri-loader-line animate_spin mr-2"> Proecessing</i>`;

    const email = form.elements.email.value.trim();

    const payload = {
      email: email,
      fileId: id,
    };

    const { data } = await axios.post("/api/share", payload, getToken());
    toast.success(data.message);
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  } finally {
    Swal.close();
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
