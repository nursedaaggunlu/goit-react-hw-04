import Modal from "react-modal";
import styles from "./ImageModal.module.css";
import { useState } from "react";

export default function ImageModal({ image, onClose }) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  if (!image) return null;

  const capitalizeFirstLetter = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <Modal
      isOpen={true}
      onRequestClose={onClose}
      className={styles.modal}
      overlayClassName={styles.overlay}
      shouldCloseOnOverlayClick
      shouldCloseOnEsc
      ariaHideApp={false}
    >
      <img
        src={image.urls.regular}
        alt={image.alt_description || "Image"}
        className={styles.image}
        onLoad={() => setIsImageLoaded(true)}
      />

      {isImageLoaded && (
        <div className={styles.info}>
          <p>
            <strong>Author:</strong> {image.user.name}
          </p>

          {image.alt_description && (
            <p>
              <strong>Description:</strong>{" "}
              {capitalizeFirstLetter(image.alt_description)}
            </p>
          )}

          <p>
            <strong>Likes:</strong> ❤️ {image.likes}
          </p>
        </div>
      )}
    </Modal>
  );
}
