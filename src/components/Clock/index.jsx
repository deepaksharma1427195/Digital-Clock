import { Component } from "react";
import "./index.css"

class Clock extends Component{

    state = {
        time: new Date()
    }

    componentDidMount(){
        this.clock = setInterval(()=>{
            this.setState({
                time: new Date()
            })
        },1000)
    }

    componentWillUnmount(){
        clearInterval(this.clock)
    }

    render(){
        const{time} = this.state
        return(
            <div className="card">
                <h1 className="heading">Digital Clock</h1>
                <p className="para">{time.toLocaleTimeString()}</p>
            </div>
        )
    }

}

export default Clock