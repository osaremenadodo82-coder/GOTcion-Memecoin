<?php
session_start();
if (!isset($_SESSION["user_id"])) {
    header("Location: login.php");
    exit;
}
?>


<!-- ...existing code... -->
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>GOT coin — Meme Coin</title>
  <link rel="stylesheet" href="index2.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="#"><img src="image/working-pic/logo4.jpg" alt="" 
        width="30px" height="30px"></a>
  <div class="mobile-btn" id="menuBtn">☰</div>
      <nav class="nav" id="mobileNav">
        <a href="#home">Home</a>
        <a href="#tokenomics">Tokenomics</a>
        <a href="#roadmap">Roadmap</a>
        <a href="#about">About</a>
          <a href="#community">Community</a>
      </nav>
      <div class="header-cta">
        <div class="header-cta">
          <div class="header-cta">
  
            <a href="login.php" class="btn btn-primary">Login</a>
            <a href="register.php" class="btn btn-outline">Register</a>

    <a href="login.php" class="btn btn-primary">Login</a>
    <a href="register.php" class="btn btn-outline">Register</a>
   </div>
 
        <button class="btn btn-primary">Buy</button>
        <button class="btn btn-outline">Contract</button>
        <div  class="hamburger" onclick="
        toggleMenu()"></div>
      </div>
    </div>
  </header>

  <main>
    <!-- Home / Hero -->
    <section class="home" id="home">
      <div class="container home-inner">
        <div class="home-image-container">
        <div class="home-image">
          <img src="image/working-pic/home-image.jpg"  
           alt="OG Trust mascot illustration" class="home-image-content">
           </div>
        </div>

        <div class="home-text">
          <h1>GOT coin— A playful meme coin with community-first 
            launches</h1>
          <p class="lead">Join the decentralized community,
             vote on features, and enjoy fair launches with 
             anti-whale tokenomics.</p>
          <div class="home-cta">
            <a href="#tokenomics" class="btn">Tokenomics</a>
            <a href="#roadmap" class="btn">Roadmap</a>
          </div>

          <ul class="home-features">
            <li>Reflective rewards</li>
            <li>Auto-liquidity & burn</li>
            <li>Community governance</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Tokenomics -->
    <section id="tokenomics" class="section container">
      <h2>Tokenomics</h2>
      <div class="grid">
        <div class="card">
          
  <section id="market" class="section">
     <div class="card">
        <h2>Market Prices</h2>
    <div id="prices">Loading...</div>
  </div>
</section>
          <h3>Total Supply</h3>
          <p>1,000,000,000 GOT</p>
        </div>
        <div class="card">
          <h3>Tax</h3>
          <p>4% Reflection / 3% Auto-Liquidity / 3% Burn</p>
        </div>
        <div class="card">
          <h3>Anti-Whale</h3>
          <p>Max wallet 2% on launch</p>
        </div>
      </div>
    </section>

    <!-- Roadmap -->
    <section id="roadmap" class="section container">
      <h2>Roadmap</h2>
      <ol class="roadmap">
        <li>Launch & community building</li>
        <li>Exchange listings & staking</li>
        <li>Merch, NFTs & governance portal</li>
      </ol>
    </section>
      <section id="media" class="section container">
  <h2>Watch Our Videos</h2>
  <p>Learn more about our coin and community through our videos.</p>

  <div class="video-gallery">
    <div class="video">
      <h3>Introduction to Our Coin</h3>
      <iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO_ID_1" frameborder="0" allowfullscreen></iframe>
    </div>
    <div class="video">
      <h3>Community Events</h3>
      <iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO_ID_2" frameborder="0" allowfullscreen></iframe>
    </div>
    <div class="video">
      <h3>How to Buy</h3>
      <iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO_ID_3" frameborder="0" allowfullscreen></iframe>
    </div>
  </div>

  <h2>Our Coin in Pictures</h2>
  <p>Check out some images related to our coin and community.</p>

  <div class="image-gallery">
    <img src="image/working-pic/logo10.jpg" alt="Coin Image 1" />
    <img src="image/working-pic/logo4.jpg" alt="Coin Image 2" />
    <img src="image/working-pic/logo9.jpg" alt="Coin Image 3" />
  </div>

    <!-- About -->
    <section id="about" class="section container">
      <h2>About GOT coin</h2>
      <p>GOT coin is a community-driven meme token focused on fairness, transparency,
         and fun. This site is a marketing front-end — always verify
          contract addresses and audits before interacting.</p>
    </section>
  </main>
  <section id="community" class="section container">
  <h2>Support Our Community</h2>
  <p>Your contributions help us grow and improve our community. Every donation counts!</p>
  
  <form id="donationForm" class="form">
    <label for="donorName">Name</label>
    <input type="text" id="donorName" name="name" required placeholder="Your name">

    <label for="donorEmail">Email</label>
    <input type="email" id="donorEmail" name="email" required placeholder="you@example.com">

    <label for="donationAmount">Donation Amount (USD)</label>
    <input type="number" id="donationAmount" name="amount" required placeholder="Enter amount" min="1">

    <button type="submit" class="btn">Donate</button>
  </form>

  <div class="donation-info">
    <p>We accept donations via:</p>
    <ul>
      <li>PayPal</li>
      <li>Credit/Debit Cards</li>
      <li>Cryptocurrency</li>
    </ul>
  </div>



    
    
  
    <!-- Community / Submit Suggestion -->
    <section id="community" class="section container">
      <div class="community-grid">
        <div class="community-info">
          <h2>Community & Suggestions</h2>
          <p>Have an idea, feature request, or feedback? Submit it below — the community votes on top suggestions and we prioritize the most popular requests.</p>

          <ul class="community-links">
            <li><a href="#" target="_blank" rel="noopener">Join our channel on youtube</a></li>
            <li><a href="https: //t.me/Gotcionco" target="_blank" rel="https: //t.me/Gotcioncom">Telegram</a></li>
            <li><a href="#" target="_blank" rel="noopener">fellow on instagram</a></li>
          </ul>

          <div class="community-note">
            <strong>Note:</strong>
             Do not submit private keys or sensitive information. 
             Submissions are public and used for community planning.
          </div>
        </div>

        <div class="community-form-wrap">
          <form id="suggestionForm" class="suggestion-form" autocomplete="off" novalidate>
            <h3>Submit a Suggestion</h3>

            <label for="s-name">Name</label>
            <input id="s-name" name="name" type="text" placeholder="Your name or handle" required>

            <label for="s-email">Email (optional)</label>
            <input id="s-email" name="email" type="email" placeholder="you@example.com">

            <label for="s-category">Category</label>
            <select id="s-category" name="category" required>
              <option value="">Choose a category</option>
              <option>Tokenomics</option>
              <option>Community Events</option>
              <option>Partnerships</option>
              <option>UI / Website</option>
              <option>Other</option>
            </select>

            <label for="s-text">Suggestion</label>
            <textarea id="s-text" name="suggestion" rows="6" placeholder="Describe your idea in detail" required></textarea>

            <label class="file-label" for="s-file">Attach (optional)</label>
            <input id="s-file" name="attachment" type="file" accept=".png,.jpg,.jpeg,.pdf,.txt">

            <label class="checkbox">
              <input type="checkbox" id="s-subscribe" name="subscribe">
              Subscribe to updates about this suggestion
            </label>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">Submit</button>
              <button type="button" id="formReset" class="btn btn-outline">Reset</button>
            </div>

            <div id="formFeedback" class="form-feedback" aria-live="polite" hidden></div>
          </form>
        </div>
      </div>
    </section>


      <footer class="site-footer">
    <div class="container">
      <p>© GOT coin— Meme Coin. This is a demo website for educational purposes.</p>
    </div>
  </footer>

  <script src="index2.js">
  </script>
</body>
</html>
  </script>
</body>
</html>
