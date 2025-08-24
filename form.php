 <form action="./send-email.php" method="POST" class="Form_Sec" id="form_quote">
     <h5>Get a Free <span class="d-block"> Consultation </span></h5>
     <!-- <p>with our Publishing Expert - Book Now!</p> -->
     <div class="row">
         <div class="col-12 col-sm-12 mb-3">
             <!-- <label for="fname" class="label">First Name</label> -->
             <input type="text" name="name" required class="form-control" placeholder="Name Here" required>
         </div>
         <div class="col-12 col-sm-12 mb-3">
             <!-- <label for="lname" class="label">Last Name</label> -->
             <input type="text" name="phone" required class="form-control" placeholder="Phone Number" required>
         </div>
     </div>
     <div class="row">
         <div class="col-12 col-sm-12 mb-3">
             <input type="email" name="email" required class="form-control" placeholder="Email Here" required>
         </div>
     </div>

     <div class="row">
         <div class="col-12 col-sm-12 mb-3">
             <label for="message" class="label">Tell Us A Little About Your Book</label>
             <textarea name="message" class="form-control" rows="4"
                 placeholder="Leave some details about your project for us to review and get back to you prepared."></textarea>
         </div>
     </div>
     <!-- <div class="row">
                        <div class="col-12 col-sm-12 mb-3">
                            <select name="publishing" id="book" class="form-select">
                                <option value="">How soon is your Book ready to be Published?</option>
                                <option>It's ready now</option>
                                <option>In 1-3 months</option>
                                <option>In 3-6 months</option>
                                <option>Still writing</option>
                            </select>
                        </div>
                    </div> -->
     <div class="row">
         <div class="col-12 col-sm-12 mb-3">
             <button type="submit" class="submit_btn btn">Submit</button>
         </div>
     </div>
 </form>