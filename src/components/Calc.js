import {Component}  from "react";
import './style.css';
import { evaluate } from './evaluate';
export class Calculator extends Component{
    constructor(){
        super();
        this.state={exp:"",history:""};
    }
    add=(event)=>{
        const key=event.target.id;
        this.setState(({exp})=>({exp:(exp==="Error"?"":String(exp))+key}));
    }
    calc=()=>{
        const {exp,history}=this.state;
        if(exp==="") return;
        try{
            this.setState({exp:String(evaluate(String(exp))),history:history+'\n'+exp});
        }
        catch(err){
            this.setState({exp:"Error"});
        }
    }
    press=(event)=>{
        if(event.key==="Enter"||event.key===" "){event.preventDefault();event.target.click();}
    };
    clear =()=>{
        this.setState({exp:""});
    };
    render(){
        return(
            <div id="container">
            <div id="screen">
                <div className="camera"></div>
                <p className="history">{this.state.history}</p>
              <div className="exp"> <h2>{this.state.exp}</h2></div>
            </div>
            <div id="keys">
            <div id="left">
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="7" onClick={this.add} >7️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="8" onClick={this.add} >8️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="9" onClick={this.add} >9️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="4" onClick={this.add} >4️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="5" onClick={this.add} >5️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="6" onClick={this.add} >6️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="1" onClick={this.add} >1️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="2" onClick={this.add} >2️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="3" onClick={this.add} >3️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="0" onClick={this.add} >0️⃣</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="." onClick={this.add} >⊡</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="calc" onClick={this.calc} >🟰</div>
           </div>
           <div id="right">
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="back" onClick={this.clear}>🔙</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="/" onClick={this.add} >➗</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="*" onClick={this.add} >✖</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="-" onClick={this.add} >➖</div>
           <div className="key" role="button" tabIndex={0} onKeyDown={this.press} id="+" onClick={this.add} >➕</div>
            </div>
            </div>
            </div>
        )
    }
}
