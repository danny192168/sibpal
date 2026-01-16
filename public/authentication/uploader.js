// /**
//  * Uploads a file to Cloudinary
//  * @param {File} file - The file to upload
//  * @returns {Promise<{success: boolean, url?: string, error?: string}>} Upload result
//  */
// export async function uploadFile(file) {
//   if (!file) {
//     return { success: false, error: "No file provided" };
//   }

//   try {
//     const data = new FormData();
//     data.append("file", file);
//     data.append("upload_preset", "media_storage_loudinary");
//     data.append("cloud_name", "dxbpb73i3");

//     const response = await fetch(
//       "https://api.cloudinary.com/v1_1/dxbpb73i3/image/upload",
//       {
//         method: "POST",
//         body: data,
//       }
//     );

//     if (!response.ok) {
//       throw new Error(`Upload failed with status: ${response.status}`);
//     }

//     const result = await response.json();
//     return {
//       success: true,
//       url: result.secure_url,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       error: error.message || "Upload failed",
//     };
//   }
// }

// alert("Hey");
