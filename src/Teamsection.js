import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import imageSrcCopy17 from './image copy 17.png';
import imageSrcCopy18 from './image copy 18.png';
import imageSrcCopy19 from './image copy 19.png';


const styles = {
  sectionWrapper: {
    paddingBottom: '40px',
    paddingTop: '40px',
    paddingBottomMd: '120px',
    paddingTopMd: '48px',
    backgroundColor: '#202B93',
    color:'white' 
  },
  mb16: { marginBottom: '16px' },
  mb32: { marginBottom: '32px' },
  mbMd48: { marginBottom: '48px' },
  textBodyMain: { color: 'white' },
  ms8: { marginLeft: '8px' },
  textTag: { fontSize: '0.875rem', color: 'white' },
};

const TeamSection = () => {
  return (
    <div style={styles.sectionWrapper}>
      <div className="container">
        <div className="row mb-16 justify-content-center" style={styles.mb16}>
          <div className="col-auto">
            <img
              width="32"
              height="32"
              className="img-fluid"
              loading="lazy"
              alt="Quote"
              src={imageSrcCopy18}
            />
          </div>
        </div>
        <div className="row mb-32 mb-md-48" style={{ ...styles.mb32, ...styles.mbMd48 }}>
          <div className="col-12 col-md-8 offset-md-2 text-center">
            <h5 className="title mb-4" id="landingTeamTitle">
              Meet the team
            </h5>
            <p className="subtitle text-body-main mb-16" style={styles.textBodyMain}>
              <span id="landingTeamText">
                We're a global team of laundry, tech, and logistics experts on a mission to free people from laundry so that they can spend more time doing what they
              </span>
              <img
                width="17"
                height="15"
                className="ms-8"
                style={styles.ms8}
                loading="lazy"
                alt="Heart yellow"
                src={imageSrcCopy17}
              />
            </p>
            <p className="text-tag team" id="landingTeamSignature" style={styles.textTag}>
              TEAM LAUNDRYHEAP
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <img
              className="img-fluid w-100"
              id="landingTeamImage"
              width="688"
              height="564"
              loading="lazy"
              alt="Team 2x"
              src={imageSrcCopy19}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
