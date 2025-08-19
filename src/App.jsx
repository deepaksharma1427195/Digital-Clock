import { Component } from "react";
import "./App.css"
import Clock from "./components/Clock";

class App extends Component{

  state = {
    isShow: true
  }

  toggleBtn = ()=>{
    this.setState({
      isShow: !this.state.isShow
    })
  }

  render(){
    const{isShow} = this.state
    return(
      
      <div className="background">
        <button onClick={this.toggleBtn} className="btn">{isShow?"Hide":"Show"}</button>
        {isShow && <Clock/>}
        
      </div>
    )
  }
}

export default App