import React, { Component } from 'react'

//global variable
let x = 12;
const y = 23.6;

let view = false;

let colors = ["red","blue","green","orange","purple","white","black"]

let users = [
    {
        id:1,
        name:"John",
        email:"john@gmail.com",
        age:22,
        address: {
            city: "bengaluru"
        }
    },
    {
        id:2,
        name:"Johnnie",
        email:"johnnie@gmail.com",
        age:21,
        address: {
            city: "hassan"
        }
    },{
        id:3,
        name:"Johnnmark",
        email:"mark@gmail.com",
        age:23,
        address: {
            city: "mysore"
        }
    }
]

class Page5 extends Component {
    constructor(props) {
        super(props)
        this.p = 1234.56;
        this.q = 538.900;
        }

        clickHandler(){
            alert("butto clicked")
        }

    render() {

     //local
        let a = 256;
        const b = 23.4;
    return (
        <div>
            <h3>Variables and data binding class component</h3>
            <h4> x = {x}</h4>
            <h4> y = {y}</h4>
            <hr />

            <h4> a = {a}</h4>
            <h4> b = {b}</h4>
            <h4> sum = {a+b} </h4>
            <hr />

            <h4> p ={this.p} </h4>
            <h4> q ={this.q} </h4>
            <hr />

            <h3>Boolean = {view ? <span>Say True</span>: <span>Say False</span>}</h3>

            <div>
                {
                    colors?.map(function(item,index){
                        return (
                            <p key={index}>{item}</p>
                        )
                    })
                }
            </div>

            <hr />

            <section>
                {
                    users?.map((item,index) => {
                        return (
                            <div key={index}>
                                <h3> {item?.name}</h3>
                                <p> email = {item?.email}</p>
                            </div>
                        )
                    })
                }
            </section>

        </div>
    )
}
}

export default Page5
