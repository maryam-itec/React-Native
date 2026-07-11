import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc}  from '@react-native-firebase/firestore';

const db = getFirestore();

export const addUserData = async (userData) => {
    try {
        console.log("Adding data:",userData);
        const docRef = await addDoc(collection(db,'users'),userData);
        alert("Data Saved Successfully!");
        console.log('User added Successfully! with ID:',docRef.id);
    } catch (error) {
        alert("Error:"+error.message);
        console.error('Error adding user data: ',error); 
    }
};

export const getUsers = async () => {
    try {
        const usersSnapshot = await getDocs(collection(db,'users'));
        const users = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), }));
        console.log('Fetched Users: ', users);
        return users;
    } catch (error) {
        console.error('Error fetching data: ',error); 
    }
};

export const updateUser = async (id, updatedData) => {
    try {
        const userRef = doc(db,'users',id);
        await updateDoc(userRef, updatedData);
        console.log('User updated Successfully!');
    } catch (error) {
        console.error('Error updating user data: ',error); 
    }
};

export const deleteUser = async (id) => {
    try {
        await deleteDoc(doc(db,'users',id));
        console.log('User deleted Successfully!');
    } catch (error) {
        console.error('Error deleting user data: ',error); 
    }
};