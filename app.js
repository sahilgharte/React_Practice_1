

// this React's createElement api is different than the javaScript
        // Take 3 argument -> 1 -> what Tag ||  2-> Object ||  3-> What to put in the tag.
        //createElement i a core thing of React
        // const heading = React.createElement("h1", {id:"heading", xyz: "I Am Sahil"}, "Hello World");
        
                const nestedTag = React.createElement("div", 
                    {id:"parent"}, 
                    React.createElement("div",
                         {id: "child"}, [
                            React.createElement("h1", 
                            {id:"h1"}, 
                            "Inside the h1 tags"), React.createElement("h2", 
                            {id:"h2"}, 
                            "Inside the h2 tags")
                            ]
                    )
                );

                console.log(nestedTag)


        //Need to put heading to id root
        // createRoot it is a job of React DOM
        // React DOM ->. used when need to put the tag inside the body
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(nestedTag); 

