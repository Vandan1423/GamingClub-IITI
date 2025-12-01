export function Image(img_src){
    return (
        <>
            <img
                src={img_src}
                alt="Glitchpop"
                fetchpriority="high"
            />
        </>
    )
}