import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const QuoteSection = () => {
  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6 text-center">
          <blockquote className="blockquote">
            <p className="mb-0" style={{ fontSize: '29px', fontWeight: 'bold',fontFamily:'Verdana, Arial, Helvetica, sans-serif',color:"black" }}>
              We're investing into one of the largest fleets of electric delivery vehicles.
            </p>
            <p className="mb-0" style={{ fontSize: '25px', color: 'blue',padding:'10px' }}>
              {'\"' }
            </p>
            <p className="mb-0" style={{ fontSize: '17px', color: 'blue',padding:'10px' }}>
              {"Amazing! That will become the single largest fleet of trikes/quadricycles in operation! So positive to witness a shift from token orders from companies (look good) to full commercial roll out."}
            </p>
            <footer className="blockquote-footer mt-2" style={{ color: 'blue', fontSize: '16px',padding:'10px' }}>
              FOUNDER OF GREENAER
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default QuoteSection;
