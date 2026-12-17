export class DocumentVerificationPage {
  constructor(page) {
    this.page = page;
    this.stageHeading = page.getByRole('heading', { name: 'DOCUMENT VERIFICATION STAGE' });
    this.locationText = page.getByText('Blantyre');
    this.arnHeading = page.getByRole('heading', { name: 'ARN Number' });
  }
}
