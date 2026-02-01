import { useContext, useEffect, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";

function Dashboard() {
  const { token, logout } = useContext(AuthContext);

  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);
  const [file, setFile] = useState(null);
  const [currentFolder, setCurrentFolder] = useState(null);

  // OPEN FOLDER
  const openFolder = (folder) => {
    setCurrentFolder(folder);
  };

  // BACK BUTTON
  const goBack = () => {
    setCurrentFolder(null);
  };

  // FETCH FILES
  const fetchFiles = async () => {
    try {
      const res = await api.get("/files", {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          folderId: currentFolder?._id || null
        }
      });

      setFiles(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // FETCH FOLDERS
  const fetchFolders = async () => {
    try {
      const res = await api.get("/folders", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setFolders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // CREATE FOLDER
  const createFolder = async () => {
    const name = prompt("Enter folder name");
    if (!name) return;

    try {
      await api.post(
        "/folders/create",
        {
          name,
          parentFolder: currentFolder?._id || null
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      fetchFolders();
    } catch (err) {
      console.log(err);
    }
  };

  // DOWNLOAD FILE
  const downloadFile = async (fileId) => {
    try {
      const res = await api.get(`/files/download/${fileId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      window.open(res.data.url, "_blank");
    } catch (err) {
      console.log(err);
      alert("Download failed");
    }
  };

  // NORMAL UPLOAD BUTTON
  const uploadFile = async () => {
    if (!file) return alert("Select file first");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folderId", currentFolder?._id || null);

    try {
      await api.post("/files/upload", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchFiles();
     toast.success("File uploaded")

    } catch (err) {
      console.log(err);
      alert("Upload failed");
    }
  };

  // ⭐ DRAG DROP UPLOAD
const onDrop = async (acceptedFiles) => {
  if (!acceptedFiles.length) return;

  const formData = new FormData();
  formData.append("file", acceptedFiles[0]);

  if (currentFolder?._id) {
    formData.append("folderId", currentFolder._id);
  }

  try {
    await api.post("/files/upload", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data"
      }
    });

    fetchFiles();
   toast.success("File uploaded")


  } catch (err) {
    console.log(err.response?.data || err.message);
    alert("Upload failed");
  }
};


  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  // LOAD DATA
  useEffect(() => {
    if (token) {
      fetchFiles();
      fetchFolders();
    }
  }, [token, currentFolder]);

  return (
    <div className="p-10 bg-gray-900 min-h-screen text-white">

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl">Dashboard</h1>

        <div className="flex gap-3">
          <button
            onClick={createFolder}
            className="bg-green-600 px-4 py-2 rounded"
          >
            + Folder
          </button>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {/* BACK BUTTON */}
      {currentFolder && (
        <button
          onClick={goBack}
          className="mb-4 bg-gray-700 px-3 py-1 rounded"
        >
          ← Back
        </button>
      )}

      {/* ⭐ DRAG DROP AREA */}
      <div
        {...getRootProps()}
        className="border-2 border-dashed border-blue-400 p-10 text-center rounded cursor-pointer mb-6"
      >
        <input {...getInputProps()} />

        {isDragActive ? (
          <p>Drop the file here...</p>
        ) : (
          <p>Drag & Drop file here OR click to upload</p>
        )}
      </div>

      {/* NORMAL FILE UPLOAD */}
      <div className="mb-6">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button
          onClick={uploadFile}
          className="ml-4 bg-blue-600 px-4 py-2 rounded"
        >
          Upload
        </button>
      </div>

      {/* FOLDERS */}
      {!currentFolder && (
        <>
          <h2 className="text-xl mb-2">Folders</h2>

          {folders.map((folder) => (
            <div
              key={folder._id}
              onClick={() => openFolder(folder)}
              className="p-3 border-b border-gray-700 cursor-pointer hover:bg-gray-800"
            >
              📁 {folder.name}
            </div>
          ))}
        </>
      )}

      {/* FILES */}
      <div className="mt-6">
        <h2 className="text-xl mb-2">Files</h2>

        {files.map((f) => (
          <div
            key={f._id}
            className="p-3 border-b border-gray-700 flex justify-between"
          >
            <span>📄 {f.name}</span>

            <button
              onClick={() => downloadFile(f._id)}
              className="bg-green-600 px-3 py-1 rounded text-sm"
            >
              Download
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;
