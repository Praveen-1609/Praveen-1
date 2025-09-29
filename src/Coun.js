import React,{Component} from "react";

//supe is use to extending or call the parent component
//class componentname extends compnent
class Counter extends Component {
    
    constuctor(props){
        // super(props);
        this.state={ count : 0};//this key word is use to
    }
    increment=()=>{
        this.setState({ count: this.state.count +1});
       
    };
    render(){
        return(
            <div>
                <h2>Class Counter:{this.state.count}</h2>
                <button onClick={this.increment}>+1</button>
            </div>
        );

    }

}

export default Counter;
