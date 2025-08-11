function Bio() {
    const [viewBio, setViewBio] = useState(false);
    return (
        <div className="mb-6 rounded-xl p-7">
            <h2>Bio</h2>
            <h3 className="mb-6 font-semibold text-lg">Sreehari</h3>
            <button className="bg-green-600 font-semibold rounded-md text-black"
            onClick={() => setViewBio(!viewBio)}></button>

        </div>

    );
}