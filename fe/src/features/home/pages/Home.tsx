import axiosClient from "@/services/http/axios.config";

function Home() {
  return (
    <>
      <h1>Home page</h1>
      <button
        onClick={async () => {
          await axiosClient.get("/test");
        }}
      >test</button>
    </>
  );
}

export default Home;
