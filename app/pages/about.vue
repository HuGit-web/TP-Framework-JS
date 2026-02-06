<template>
    <div>
        <PageHero
            badge="ABOUT"
            title="About Me"
            subtitle="A few things about who I am and what I love."
        />

        <section class="section">
            <h2 class="section-title">Who am I?</h2>
            <p class="section-text">
                I am a student who enjoys building clean, simple, and user-friendly interfaces. when I'm not coding, you can find me playing video games, reading manga, listening to some banger music, or hiking in the mountains.
            </p>
        </section>

        <section class="section">
            <h2 class="section-title">Interests</h2>
            
            <BaseInteret title="Games (Top 5)" icon="mdi:gamepad-variant">
                <GameCard title="Red Dead Redemption 2" image="/images/games/rdr2.jpg" :rank="1" link="https://www.rockstargames.com/fr/reddeadredemption2" />
                <GameCard title="Cyberpunk 2077" image="/images/games/cyberpunk.jpg" :rank="2" link="https://www.cyberpunk.net/us/fr/" />
                <GameCard title="Clair Obscur" image="/images/games/clairObscur.jpg" :rank="3" link="https://www.expedition33.com/" />
                <GameCard title="The Witcher 3" image="/images/games/witcher3.jpg" :rank="4" link="https://www.thewitcher.com/au/fr/witcher3" />
                <GameCard title="Kingdom Come Deliverance 2" image="/images/games/kcd2.jpg" :rank="5" link="https://www.deepsilver.com/fr/games/kingdom-come-deliverance-ii" />
            </BaseInteret>

            <BaseInteret title="Manga Recently Read" icon="mdi:book-open-variant">    
                <MangaCard title="Claymore" image="/images/manga/claymore.jpg" status="Finished" />
                <MangaCard title="Jujutsu Kaisen" image="/images/manga/jjk.jpg" status="Finished" />
                <MangaCard title="Chainsaw Man" image="/images/manga/chainsawMan.jpg" status="Reading" />
                <MangaCard title="Vinland Saga" image="/images/manga/vinlandSaga.jpg" status="Finished" />
                <MangaCard title="Vagabond" image="/images/manga/vagabond.jpg" status="Finished" />
                <MangaCard title="Berserk" image="/images/manga/berserk.jpg" status="Reading" />
            </BaseInteret>

            <BaseInteret title="Songs I Enjoy" icon="mdi:music">
                <MusicCard title="Let It Happen" artist="Tame Impala" image="/images/music/let.jpg" />
                <MusicCard title="Wicked Game" artist="Chris Isaak" image="/images/music/wicked.jpg" />
                <MusicCard title="For Whom The Bells Tolls" artist="Metallica" image="/images/music/bell.jpg" />
                <MusicCard title="Nightcall" artist="Kavinsky" image="/images/music/nightcall.jpg" />
                <MusicCard title="Feel Good Inc" artist="Gorillaz" image="/images/music/feel.jpg" />
                <MusicCard title="End Of Beginning" artist="Djo" image="/images/music/end.jpg" />
                <MusicCard title="Invisible" artist="Duran Duran" image="/images/music/invisible.jpg" />
                <MusicCard title="F.L.Y" artist="SPECTRUM" image="/images/music/fly.jpg" />
                <MusicCard title="This fffire" artist="Franz Ferdinand" image="/images/music/fffire.jpg" />
                <MusicCard title="Everlong" artist="Foo Fighters" image="/images/music/everlong.jpg" />
            </BaseInteret>

            <BaseInteret title="My last Hike In Switzerland" icon="mdi:terrain">
                <HikingPhoto image="/images/hiking/photo1.jpg" title="Mountain lake" />
                <HikingPhoto image="/images/hiking/photo2.jpg" title="Sunrise trail" />
                <HikingPhoto image="/images/hiking/photo3.jpg" title="Forest path" />
            </BaseInteret>
        </section>
    </div>
</template>