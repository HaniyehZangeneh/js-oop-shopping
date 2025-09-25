const fetchData = async () => {
  const results = await fetch("data.json");
  const json = await results.json();
  return json;
};

export default fetchData;
