import { useState } from "react";
import axios from "axios";

function AIAssistant({ setAiData }) {

  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState(null);


  const askAI = async () => {

    if (!prompt.trim()) {

      alert("Please enter a prompt.");
      return;

    }


    try {

      setLoading(true);

      setAnswer("");
      setExtracted(null);



      // 1. Extract interaction details

      const extractRes = await axios.post(

        "http://127.0.0.1:8000/ai/extract",

        {
          message: prompt,
        }

      );


      const data = extractRes.data;

      console.log("AI Extracted Data:", data);


      // Send data to form

      setAiData(data);


      // Show extracted data

      setExtracted(data);



      // 2. Get AI response

      const chatRes = await axios.post(

        "http://127.0.0.1:8000/ai/",

        {
          message: prompt,
        }

      );


      setAnswer(chatRes.data.response);



      // Clear textbox

      setPrompt("");



    } catch(error) {


      console.log(error);

      alert("AI Error");


    } finally {


      setLoading(false);


    }


  };



  return (

    <div className="card">


      <h3>
        🤖 AI Assistant
      </h3>



      <textarea

        rows="8"

        placeholder="Describe interaction with HCP..."

        value={prompt}

        onChange={(e)=>setPrompt(e.target.value)}

      />



      <button onClick={askAI}>

        {
          loading
          ?
          "Analyzing..."
          :
          "Analyze Interaction"
        }

      </button>




      {
        loading &&

        <p>
          🤖 AI is analyzing the interaction...
        </p>

      }





      {
        extracted &&

        <div
          style={{
            marginTop:"15px",
            padding:"15px",
            background:"#eef6ff",
            borderRadius:"10px"
          }}
        >

          <h4>
            ✅ Extracted Details
          </h4>


          <p>
            <b>HCP:</b> {extracted.hcp_name}
          </p>


          <p>
            <b>Type:</b> {extracted.interaction_type}
          </p>


          <p>
            <b>Topic:</b> {extracted.topics_discussed}
          </p>


          <p>
            <b>Sentiment:</b> {extracted.sentiment}
          </p>


          <b>Outcomes:</b> {extracted?.outcomes || "No outcome found"}


          <p>
            <b>Follow Up:</b> {extracted.follow_up}
          </p>


        </div>

      }





      {
        answer &&

        <div

          style={{

            marginTop:"15px",

            background:"#f5f5f5",

            padding:"15px",

            borderRadius:"10px",

            whiteSpace:"pre-wrap",

            lineHeight:"1.6"

          }}

        >

          <h4>
            AI Response
          </h4>


          {answer}


        </div>

      }



    </div>

  );


}


export default AIAssistant;