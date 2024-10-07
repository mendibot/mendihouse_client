
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

export async function signInWithGoogle(setAuthUser: (user: any) => void) {

  try {

    // Check if your device supports Google Play
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    // Get the user's ID token
    const { data } = await GoogleSignin.signIn();

    if (data?.idToken)
      {
        const { idToken } = data;
        console.log("Received ID TOKEN");
        
        

        // Create a Google credential with the token
        const googleCredential = auth.GoogleAuthProvider.credential(idToken);
        console.log("Received GOOGLECREDENTIAL");
        
        

        // Log in to Firebase with the credential
        const userCredential = await auth().signInWithCredential(googleCredential);
        console.log("Received USERCREDENTIAL");

        // Obtain Firebase ID Token
        const firebaseIdToken = await userCredential.user.getIdToken();
        console.log("Received FIREBASE ID TOKEN");

        // console.log('Firebase ID Token:', firebaseIdToken);

        try {

          // console.log("Before response")

          const response = await fetch('https://mendihouse-server.onrender.com/api/token', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ tokenId: firebaseIdToken }),
          });

          // console.log("After response");

          const result = await response.json();

          if (!response.ok) {
            throw new Error(result.message || 'Error in authentication');
          }

          // If the API returns a user object, update authUser state.
          if (result?.user)
          {
            console.log('\n ======== SUCCESFUL LOGIN ========');
            console.log(result.user);
            setAuthUser(result.user);
            auth().signInWithCredential(googleCredential);
          }

        } catch (error) {
          console.error('Error in POST request for login:', error);
        }

      } else {
        throw new Error('Could not obtain idToken or user');
      }
  } catch (error)
  {
    if (error instanceof Error) {
      console.log('There was an error logging in', error.message);
    }
  }
}

// export async function signOut() {
//   try {
//     await GoogleSignin.signOut();
//     await auth().signOut();
//   } catch (error) {
//     console.error('Error signing out:', error.message);
//     throw error;
//   }
// }