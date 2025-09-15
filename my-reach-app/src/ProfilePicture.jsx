
function ProfilePicture() {
    //定义图片路径，指向本地assets文件夹中的pikachu.png
    const imageUrl = './src/assets/pikachu.png';
    // 定义点击事件处理函数，当点击时隐藏图片
    const handleClick = (e) => e.target.style.display = "none";
    // 返回JSX：一个图片元素，设置了点击事件处理
    return (<img onClick={(e) => handleClick(e)} src={imageUrl}></img>);
}

export default ProfilePicture