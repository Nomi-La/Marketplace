import { useState } from "react";
import NativeCamera from "../../components/TakeAPhoto/NativeCamera";
import PhotoPreview from "../../components/TakeAPhoto/PhotoPreview";
import CropperView from "../../components/TakeAPhoto/CropperView";

const TakeAPhoto = () => {
    const [photo, setPhoto] = useState(null);
    const [cropping, setCropping] = useState(false);

    const handleSave = async (photoData) => {
        const blob = await (await fetch(photoData)).blob();
        const formData = new FormData();
        formData.append("photo", blob, "photo.jpg");

        /*try {
            await fetch("https://your-api-endpoint.com/upload", {
                method: "POST",
                body: formData,
            });
            alert("Photo uploaded!");
        } catch (err) {
            console.error("Upload error", err);
        }*/
    };

    return (
        <>
            {cropping && (
                <CropperView
                    src={photo}
                    onCancel={() => setCropping(false)}
                    onCropDone={(croppedUrl) => {
                        setPhoto(croppedUrl);
                        setCropping(false);
                    }}
                />
            )}

            {!photo && !cropping && (
                <NativeCamera
                    onCapture={(img) => setPhoto(img)}
                    onBack={() => window.history.back()}
                />
            )}

            {photo && !cropping && (
                <PhotoPreview
                    photo={photo}
                    onRetake={() => setPhoto(null)}
                    onCrop={() => setCropping(true)}
                    onSave={handleSave}
                />
            )}
        </>
    );
};

export default TakeAPhoto;
