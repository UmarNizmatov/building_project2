const my_render = (req, res) => {
  res.render(req.params.name);
};
export default my_render;
