import{
    addDoc,
    collection,
    deleteDoc,
    doc,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
    Unsubscribe,
    updateDoc,
} from "firebase/firestore";
import {db} from "../config/firebaseConfig";


export type itemStatus = "Lost" |"Found" ;

export interface ItemInput {
    title: string;
    location : string;
    contact : string;
    status : ItemStatus;


}
export interace lostFoundItem extends itemInput{
    id : string;
    createdAt?: Timestamp | null;
}

const COLLECTION_NAME = "lost_items" ; 
const itemsCollectionref = collection(db,COLLECTION_NAME);

export const addItem = async ({
    title,
    location,
    contact,
    status,

}ItemImput) : Promise<string> => {
    const docRef = await addDoc (itemsCollectionRef,{
        title: title.trim(),
        location: location.trim(),
        contract : contract trim(),
        status: status||"Lost",
        createdAt: serverTimestamp(),


    });
    return docRef.id;
};

