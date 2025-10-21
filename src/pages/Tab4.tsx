import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonLoading, IonPage, IonRow, IonText, IonTitle, IonToolbar } from '@ionic/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import ExploreContainer from '../components/ExploreContainer';
import { useHistory, RouteComponentProps } from "react-router-dom";
import './Tab4.css';


const Tab3: React.FC = () => {
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState<any>(false);

  const utf8 = require('utf8');

  useEffect(() => {
    try{
      axios.get("http://vehicule-production.up.railway.app/avions").then((data) => {
        setPost(data?.data);
      });
    }
    catch(error) {
      alert(error);
    }
    // post=post.toString("utf8");
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 3</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 3</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonLoading
        
            cssClass='my-custom-class'
            isOpen={loading}
            spinner={'crescent'}
            message={'Please wait...'}
          />
          <IonRow className='row'>
          {
            post.map(data => {              
              return (
                  <IonCard className='card' key={data['id']}>
                    <IonCardHeader >
                      <IonCardTitle><Link to={"/tab2/"+data['id']}>REF{data['id']}</Link></IonCardTitle>
                      <IonCardSubtitle>{data['matricule']}</IonCardSubtitle>
                    </IonCardHeader>
                    <IonCardContent>
                    {decodeURIComponent((data['description']))}
                    </IonCardContent>
                  </IonCard>              
                );
              })
            }
            </IonRow>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
