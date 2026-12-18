"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Plus, TriangleExclamationPoint, UserRound, X } from "lucide-react";

interface ProfilePhotoUploadProps {
  onImageChange?: (file: File) => void;
  showError?: boolean;
}

async function getCroppedImage(
  imageSrc: string,
  pixelCrop: Area,
): Promise<Blob> {
  const image = new Image();
  image.src = imageSrc;

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = reject;
  });

  const canvas = document.createElement("canvas");
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not create canvas context");
  }

  context.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Could not crop image"));
      },
      "image/jpeg",
      0.92,
    );
  });
}

export default function ProfilePhotoUpload({
  onImageChange,
  showError = false,
}: ProfilePhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const [error, setError] = useState<string | null>(null);

  const maxFileSize = 5 * 1024 * 1024; // 5MB

  useEffect(() => {
    if (!imageSrc) return;

    return () => URL.revokeObjectURL(imageSrc);
  }, [imageSrc]);

  useEffect(() => {
    if (!previewUrl) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PNG or JPG/JPEG image.");
      e.target.value = "";
      return;
    }

    if (file.size > maxFileSize) {
      setError(
        "This file is too large. Pleae use a PNG or JPG/JPEG under 5MB.",
      );
      e.target.value = "";
      return;
    }

    setError("");

    setImageSrc(URL.createObjectURL(file));
    setCrop({ x: 0, y: 0 });
    setZoom(1);

    e.target.value = "";
  };

  const handleCropComplete = useCallback((_area: Area, areaPixels: Area) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleSave = async () => {
    if (!imageSrc || !croppedAreaPixels) return;

    try {
      const blob = await getCroppedImage(imageSrc, croppedAreaPixels);

      const file = new File([blob], "profile-photo.jpg", {
        type: "image/jpeg",
      });

      const preview = URL.createObjectURL(blob);

      setPreviewUrl(preview);
      setError(null);
      onImageChange?.(file);
      setImageSrc(null);
    } catch (error) {
      console.error("Image cropping failed:", error);
    }
  };

  return (
    <>
      {/* Profile picture */}
      <div className="flex flex-col gap-2 justify-center items-center relative">
        {!previewUrl && (
          <span className="size-4.5 absolute z-50 bottom-0 right-2.5 bg-zinc-950 flex justify-center items-center rounded-full">
            <Plus className="size-3 text-white stroke-1.5" />
          </span>
        )}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`size-[90px] rounded-full bg-[#D9D9D9] flex justify-center items-center relative overflow-hidden cursor-pointer ${(showError || !!error) && "border-2 border-[#9C2226]"}`}
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <UserRound className="w-10 h-14 text-[#5F5F69]" />
          )}
        </button>

        {previewUrl && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="text-sm text-[#5F5F69] underline underline-offset-4 cursor-pointer"
          >
            Replace photo
          </button>
        )}
      </div>
      {showError && !error && !previewUrl && (
        <p className="text-xs text-[#9C2226] flex gap-3 items-center justify-center">
          <TriangleExclamationPoint className="text-[#9C2226] size-3" />
          <span>A profile photo is required</span>
        </p>
      )}

      {error && (
        <p className="text-xs text-[#9C2226] flex gap-3 items-center justify-center">
          <TriangleExclamationPoint className="text-[#9C2226] size-3" />
          <span>{error}</span>
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Crop editor */}
      {imageSrc && (
        <div className="fixed inset-0 z-50 bg-black/60 flex justify-center items-center p-4 overflow-y-auto overscroll-contain">
          <div className="bg-white rounded-2xl p-5 w-full max-w-md max-h-full overflow-y-auto overscroll-contain flex flex-col gap-5">
            <div className="flex flex-col gap-5 justify-center items-center">
              <h2 className="font-bold text-[22px] text-[#353241]">
                Crop your photo
              </h2>
              <p className="text-sm text-[#5F5F69]">
                For a best results, use PNG or JPG atleast 300x300px
              </p>
            </div>

            <div className="relative w-full h-[320px] bg-black rounded-lg overflow-hidden">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={handleCropComplete}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm text-[#5F5F69]">Zoom</label>

              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setImageSrc(null)}
                className="w-[45%] py-3 rounded-lg font-medium cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={!croppedAreaPixels}
                className="w-[55%] bg-[#18171D] text-white py-3 rounded-lg font-medium disabled:opacity-50 cursor-pointer"
              >
                Save Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
