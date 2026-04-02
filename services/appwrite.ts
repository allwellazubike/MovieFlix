import { Client, Databases, ID, Query, Account } from 'react-native-appwrite';

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
const SAVED_MOVIES_COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_SAVED_MOVIES_COLLECTION_ID!;

const client = new Client()
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);


    const database = new Databases(client);

export const updateSearchCount = async (query: string, movies: Movie) => {
    try {
        const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
            Query.equal('searchTerm', query)
        ])

        if(result.documents.length > 0) {
            const existingMovie = result.documents[0];

            await database.updateDocument(
                DATABASE_ID,
                COLLECTION_ID,
                existingMovie.$id,
                { count: existingMovie.count + 1 }
            )
        } else {
            await database.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                {
                    searchTerm: query,
                    movie_id: movies.id,
                    count: 1,
                    title: movies.title,
                    poster_url: `https://image.tmdb.org/t/p/w500${movies.poster_path}`
                }
            )
        }
    } catch (error) {
        console.error('Error updating search count:', error);
        throw error;
    }
}

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined > => {
    try {
        const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
            Query.limit(5),
            Query.orderDesc('count'),
        ])
        return result.documents as unknown as TrendingMovie[];
    } catch (err) {
        console.log(err);
        return undefined;
    }
}

const account = new Account(client);



// Sign up
export const signUp = async (email: string, password: string, name: string) => {
    try {
        await account.create(ID.unique(), email, password, name);
        // automatically log them in after signing up
        await signIn(email, password);
    } catch (error) {
        console.error('Error signing up:', error);
        throw error;
    }
}

// Log in
export const signIn = async (email: string, password: string) => {
    try {
        await account.createEmailPasswordSession(email, password);
    } catch (error) {
        console.error('Error signing in:', error);
        throw error;
    }
}

// Log out
export const signOut = async () => {
    try {
        await account.deleteSession('current');
    } catch (error) {
        console.error('Error signing out:', error);
        throw error;
    }
}

// Get currently logged in user
export const getCurrentUser = async () => {
    try {
        return await account.get();
    } catch (error) {
        return null; // returns null if no user is logged in
    }
} 