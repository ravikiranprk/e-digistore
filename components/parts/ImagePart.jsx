import Image from "next/image";

export default function ImagePart({ imageSource, altText }) {
    return (
        <Image src={imageSource} alt={altText} fill />
    )
}