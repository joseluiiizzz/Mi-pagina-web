import React from 'react';

const HomePage = () => {
  return (
    <div className="home">
      <div className="hero-image">
        <img src="path_to_your_image.jpg" alt="Hero" className="img-fluid" />
        <div className="hero-text">
          <h1>Bienvenido a Mcortez</h1>
          <p>ENCANTADO DE CONOCERTE</p>
          <button className="btn btn-primary">Conócenos más</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;