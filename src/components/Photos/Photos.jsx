/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import axios from "axios";

const Photos = () => {
  const [photos, setPhotos] = useState([]);
  const [nextPage, setNextpage] = useState(1);
  const loadImage = async () => {
    const images = await getRandomPhotos(nextPage);
    let cloneImages = JSON.parse(JSON.stringify(photos));
    cloneImages = cloneImages.concat(images);
    setPhotos(cloneImages);
    setNextpage(nextPage + 1);
    console.log("load image");
  };
  useEffect(() => {
    document.title = "photos";
    loadImage();
  }, []);
  return (
    <div>
      <div className="grid grid-cols-4 gap-2">
        {photos.map((photo) => (
          <img
            key={photo.id}
            src={photo.download_url}
            alt=""
            className="object-cover"
          />
        ))}
      </div>

      <div>
        <button className="w-80 h-10 m-6" onClick={loadImage}>
          Load more...
        </button>
      </div>
    </div>
  );
};

const getRandomPhotos = async (page) => {
  try {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=10`
    );
    return response.data;
  } catch (error) {
    console.error("Error:", error);
  }
};

export default Photos;
