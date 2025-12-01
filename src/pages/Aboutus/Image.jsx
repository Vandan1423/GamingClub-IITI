export default function Image({ img }) {
    let style = { backgroundImage: `url(${img})` };
    return <div className="herocard" style={style}></div>;
}
