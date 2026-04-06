import "./Course.css"
import computer from "../assets/image.png"

function Course({img, head, duc, sess, topic}){
    return(
        <div className="container">
            <img src={img}  />
            <div className="list">
                <h3>{head}</h3>
                <p><i class="fa-solid fa-clock"></i>{duc}</p>
                <p><i class="fa-solid fa-users"></i>{sess}</p>
                <p><i class="fa-solid fa-book"></i>{topic}</p>
            </div>
            <div className="explore">
                <p>Explore<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#2854C5"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg></p>
            </div>
        </div>
    )
}
export default Course

